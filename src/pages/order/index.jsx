import React, { useState, useEffect } from 'react';
import {
  Table,
  Input,
  Select,
  DatePicker,
  Button,
  Space,
  Card,
  Row,
  Col,
  Tag,
  Typography,
  Avatar,
  message,
  Image
} from 'antd';
import { LuEye, LuTrash2, LuSearch, LuX } from 'react-icons/lu';
import { getOrders } from '../../apis/order'; 
import { useTranslation } from 'react-i18next';

const { RangePicker } = DatePicker;
const { Option } = Select;
const { Text } = Typography;

// --- Component Bộ lọc (Không thay đổi nhiều) ---
const OrderFilters = ({ onFilter, loading }) => {
  const { t } = useTranslation('order');
  const [orderId, setOrderId] = useState('');
  const [shippingType, setShippingType] = useState(null);
  const [dateRange, setDateRange] = useState(null);

  const handleFilter = () => {
    onFilter({
      orderId: orderId || undefined, // Gửi undefined để apiClient bỏ qua nếu rỗng
      shipping_type: shippingType || undefined,
      startDate: dateRange ? dateRange[0].toISOString() : undefined,
      endDate: dateRange ? dateRange[1].toISOString() : undefined,
    });
  };

  const handleClear = () => {
    setOrderId('');
    setShippingType(null);
    setDateRange(null);
    onFilter({});
  };

  return (
    <Card className="mb-4">
      <Row gutter={[16, 16]} align="bottom">
        <Col xs={24} sm={12} md={8}>
          <Text strong>{t('order_id')}</Text>
          <Input
            placeholder={t('search_by_order_id')}
            value={orderId}
            onChange={(e) => setOrderId(e.target.value)}
            allowClear
          />
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Text strong>{t('shipping_type')}</Text>
          <Select
            placeholder={t('select_shipping_type')}
            style={{ width: '100%' }}
            value={shippingType}
            onChange={setShippingType}
            allowClear
          >
            <Option value="Standard">Standard</Option>
            <Option value="Expedited">Expedited</Option>
            <Option value="Overnight">Overnight</Option>
          </Select>
        </Col>
        <Col xs={24} sm={12} md={6}>
          <Text strong>{t('date_range')}</Text>
          <RangePicker
            style={{ width: '100%' }}
            value={dateRange}
            onChange={setDateRange}
          />
        </Col>
        <Col xs={24} sm={12} md={4}>
          <Space>
            <Button
              type="primary"
              icon={<LuSearch />}
              onClick={handleFilter}
              loading={loading} // 3. Thêm trạng thái loading
            >
              {t('filter')}
            </Button>
            <Button icon={<LuX />} onClick={handleClear} disabled={loading}>
              {t('clear')}
            </Button>
          </Space>
        </Col>
      </Row>
    </Card>
  );
};

// --- Component Trang Order chính (Đã cập nhật) ---
const Order = () => {
  const { t } = useTranslation(['order', 'common']);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [pagination, setPagination] = useState({
    current: 1,
    pageSize: 10,
    total: 0,
  });
  const [filters, setFilters] = useState({}); 

  const fetchOrders = async (params) => {
    setLoading(true);
    try {
      const queryParams = {
        page: params.page,
        limit: params.limit,
        ...params.filters, 
      };

      const response = await getOrders(queryParams);
      console.log(response)
      setOrders(response.data.orders);
      setPagination({
        current: response.data.pagination.page,
        pageSize: response.data.pagination.limit,
        total: response.data.pagination.total,
      });
    } catch (error) {
      console.error('Failed to fetch orders:', error);
      message.error(t('common:fetch_error'));
    } finally {
      setLoading(false);
    }
  };

  // 6. useEffect ban đầu
  useEffect(() => {
    fetchOrders({ page: 1, limit: 10, filters: {} });
  }, []); // Chỉ chạy 1 lần khi trang được tải

  // 7. Xử lý khi đổi trang
  const handleTableChange = (newPagination) => {
    fetchOrders({
      page: newPagination.current,
      limit: newPagination.pageSize,
      filters: filters, // Giữ nguyên bộ lọc cũ
    });
  };

  // 8. Xử lý khi bấm nút lọc
  const handleFilter = (newFilters) => {
    setFilters(newFilters); // Lưu lại bộ lọc mới
    fetchOrders({
      page: 1, // Reset về trang 1
      limit: pagination.pageSize,
      filters: newFilters,
    });
  };

  // --- (Định nghĩa cột giữ nguyên như trước) ---
  const columns = [
    {
      title: t('col_item'),
      dataIndex: 'items',
      key: 'items',
      render: (items) => (
        <Space>
          <Image
            width={100}
            src={items[0]?.imageUrl}
            onError={() => false}
            className='rounded-xl'
          />
          <div>
            <Text strong>{items[0]?.sku}</Text>
            <br />
            <Text type="secondary">Qty: {items[0]?.quantity}</Text>
            {items.length > 1 && (
              <Text italic style={{ fontSize: 12, display: 'block' }}>
                (+{items.length - 1} more)
              </Text>
            )}
          </div>
        </Space>
      ),
    },
    {
      title: t('col_order_id'),
      dataIndex: 'orderId',
      key: 'orderId',
      render: (text) => <Text copyable>{text}</Text>,
    },
    {
      title: t('col_customer'),
      dataIndex: 'customer_infor',
      key: 'customer',
      render: (info) => info.name,
    },
    {
      title: t('col_date'),
      dataIndex: 'createdAt',
      key: 'createdAt',
      render: (date) => new Date(date).toLocaleString('vi-VN'),
    },
    {
      title: t('col_shipping'),
      dataIndex: 'shipping_type',
      key: 'shipping_type',
      render: (type) => {
        let color = 'blue';
        if (type === 'Overnight') color = 'red';
        if (type === 'Expedited') color = 'orange';
        return <Tag color={color}>{type?.toUpperCase() || 'STANDARD'}</Tag>;
      },
    },
    {
      title: t('col_tracking'),
      dataIndex: 'tracking',
      key: 'tracking',
      render: (tracking) => (tracking ? <Text copyable>{tracking}</Text> : 'N/A'),
    },
    // {
    //   title: 'Actions',
    //   key: 'actions',
    //   align: 'center',
    //   render: (_, record) => (
    //     <Space size="middle">
    //       <Button
    //         type="text"
    //         icon={<LuEye />}
    //         onClick={() => message.info(`View order: ${record.orderId}`)}
    //       />
    //       <Button
    //         type="text"
    //         danger
    //         icon={<LuTrash2 />}
    //         onClick={() => message.error(`Delete order: ${record.orderId}`)}
    //       />
    //     </Space>
    //   ),
    // },
  ];

  return (
    <Space direction="vertical" size="middle" style={{ display: 'flex' }}>
      <Typography.Title level={2}>Orders</Typography.Title>
      
      <OrderFilters onFilter={handleFilter} loading={loading} />

      <Card>
        <Table
          columns={columns}
          dataSource={orders}
          rowKey="_id"
          loading={loading} // 9. Bảng sẽ hiển thị loading
          pagination={pagination}
          onChange={handleTableChange}
          scroll={{ x: 1000 }}
        />
      </Card>
    </Space>
  );
};

export default Order;