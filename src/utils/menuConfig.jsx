// Gộp từ file dataMenu.jsx của bạn
import { 
  LuBox, LuLayoutList, LuBrain 
} from 'react-icons/lu';
import { 
  RiPaletteLine, RiTokenSwapLine, RiAdminLine 
} from 'react-icons/ri';
import {
  TbHomeStats, TbReport, TbHomeDollar, TbUsersGroup, 
  TbPackages, TbBlender
} from 'react-icons/tb';
import { MdBalance } from 'react-icons/md';
import { HiOutlineBuildingStorefront } from 'react-icons/hi2';
import { BsFiletypePsd } from 'react-icons/bs';
import { CgShoppingBag, CgFileDocument } from 'react-icons/cg';
import { IoImageOutline } from 'react-icons/io5';
import { AiOutlineFileSync, AiOutlineFundView } from 'react-icons/ai';
import { GrDocumentConfig } from 'react-icons/gr';
import { BiExtension } from 'react-icons/bi';
import { routes } from '../routes/routes';

// Đây là dữ liệu `detailMenus` của bạn
const detailMenus = {
  sales: [
    
    { key: routes.sale_listing, label: 'Listings', icon: <LuLayoutList size={20} /> },
    {
      key: 'cost_centers', // Key này phải là duy nhất
      label: 'Cost Centers',
      icon: <TbHomeDollar size={20} />,
      children: [
        { key: routes.cost_center_config, label: 'Config', icon: <GrDocumentConfig size={20} /> },
        { key: routes.cost_center_mapping, label: 'Mapping', icon: <RiTokenSwapLine size={20} /> },
        { key: routes.cost_center_group_standards, label: 'Group Standards', icon: <TbUsersGroup size={20} /> },
        { key: routes.cost_center_productTypes, label: 'Product Types', icon: <TbPackages size={20} /> },
      ],
    },
    {
      key: 'reports', // Key này phải là duy nhất
      label: 'Reports',
      icon: <TbReport size={20} />,
      children: [
        { key: routes.report_ordersCost, label: 'Orders Cost', icon: <CgShoppingBag size={20} /> },
        { key: routes.report_sale, label: 'Sale Report', icon: <TbReport size={20} /> },
        { key: routes.report_ads, label: 'Ads Report', icon: <TbReport size={20} /> },
      ],
    },
    { key: routes.extension, label: 'Extension', icon: <BiExtension size={20} /> },
    {
      key: 'monitoring',
      label: 'Monitoring',
      icon: <AiOutlineFileSync size={20} />,
      children: [{ key: '/monitoring/sync', label: 'Order Missing Sync', icon: <AiOutlineFileSync size={20} /> }], // Cần key
    },
    { key: '/amz-confirm', label: 'Amz Confirm Ship', icon: <BiExtension size={20} /> }, // Cần key
    {
      key: 'configuration',
      label: 'Configuration',
      icon: <BiExtension size={20} />,
      children: [
        { key: '/config/stores', label: 'Manage stores', icon: <BiExtension size={20} /> }, // Cần key

      ],
    },
  ],
  fulfillment: [
    { key: routes.fulfillmentScale, icon: <MdBalance size={20} />, label: 'Scale' },
    { key: routes.fulfillmentQc, icon: <TbBlender size={20} />, label: 'QC' },
    { key: '/fulfill/status', icon: <TbHomeStats size={20} />, label: 'Working Status' }, // Cần key
    {
      key: 'fulfill_reports',
      icon: <MdBalance size={20} />,
      label: 'Reports',
      children: [
        { key: '/fulfill/report/vendor', label: 'Vendor Fulfillment', icon: <BiExtension size={20} /> }, // Cần key
        { key: '/fulfill/report/pending', label: 'Vendor Pending', icon: <BiExtension size={20} /> }, // Cần key
        { key: '/fulfill/report/lng', label: 'LNG Pending', icon: <BiExtension size={20} /> }, // Cần key
        { key: '/fulfill/report/results', label: 'Working Results', icon: <TbReport size={20} /> }, // Cần key
      ],
    },
  ],
  design: [
    { key: routes.idea_task, label: 'Idea Tasks', icon: <LuBrain size={20} /> },

  ],
  vendor: [
    { key: routes.vendor_list, label: 'List Vendor', icon: <LuLayoutList size={20} /> },
  ],
};

// Đây là `topMenus` của bạn, dùng làm "vỏ bọc"
export const menuItems = [
  { key: routes.order, label: 'Orders', icon: <LuBox size={20} /> },
  { 
    key: 'sales', 
    icon: <TbHomeStats size={20} />, 
    label: 'Sales',
    children: detailMenus.sales // Gán mảng con
  },
  { 
    key: 'fulfillment', 
    icon: <MdBalance size={20} />, 
    label: 'Fulfillment',
    children: detailMenus.fulfillment // Gán mảng con
  },
  { 
    key: 'design', 
    icon: <RiPaletteLine size={20} />, 
    label: 'Design',
    children: detailMenus.design // Gán mảng con
  },
  { 
    key: 'vendor', 
    icon: <HiOutlineBuildingStorefront size={20} />, 
    label: 'Vendor',
    children: detailMenus.vendor // Gán mảng con
  },
];