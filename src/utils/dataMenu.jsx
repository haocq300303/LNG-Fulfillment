// Feather, Lucide, Remix...
import { LuBox, LuLayoutList, LuStar, LuBrain } from 'react-icons/lu';
import { LiaReact } from 'react-icons/lia';
import {
  RiPaletteLine,
  RiListIndefinite,
  RiAdvertisementLine,
  RiTokenSwapLine,
  RiContractLine,
  RiSettings2Line,
  RiErrorWarningLine,
  RiAdminLine,
} from 'react-icons/ri';
import {
  TbHomeStats,
  TbReport,
  TbReportSearch,
  TbHomeDollar,
  TbUsersGroup,
  TbPackages,
  TbCookie,
  TbBlender,
  TbBuildingFactory2,
  TbBuildingStore,
} from 'react-icons/tb';
import { FaAmazon, FaShopify, FaBalanceScaleLeft } from 'react-icons/fa';
import { MdBalance, MdOutlinePendingActions } from 'react-icons/md';
import { HiOutlineBuildingStorefront, HiOutlineKey } from 'react-icons/hi2';
import { BsFiletypePsd, BsGraphUp } from 'react-icons/bs';
import { CgShoppingBag, CgFileDocument } from 'react-icons/cg';
import { IoImageOutline, IoStorefrontOutline } from 'react-icons/io5';
import { AiOutlineFileSync, AiOutlineCopy, AiOutlineFundView, AiFillIdcard } from 'react-icons/ai';
import { GrDocumentConfig } from 'react-icons/gr';
import { BiCubeAlt } from 'react-icons/bi';
import { BiExtension } from 'react-icons/bi';
import { routes } from '../routes/routes';

export const topMenus = [
  { key: 'sales', icon: <TbHomeStats size={20} />, label: 'Sales' },
  { key: 'fulfillment', icon: <MdBalance size={20} />, label: 'Fulfillment' },
  { key: 'design', icon: <RiPaletteLine size={20} />, label: 'Design' },
  { key: 'vendor', icon: <HiOutlineBuildingStorefront size={20} />, label: 'Vendor' },
];

export const detailMenus = {
  sales: [
    {
      key: routes.order_amazon,
      label: 'Orders',
      icon: <LuBox size={20} />,
      // children: [
      //   { key: routes.order_amazon, label: 'Amazon', icon: <FaAmazon size={20} /> },
      //   // { key: '/order/shopify', label: 'Shopify', icon: <FaShopify size={20} /> },
      // ],
    },
    {
      key: routes.sale_listing,
      label: 'Listings',
      icon: <LuLayoutList size={20} />,
    },
    {
      key: routes.cost_center,
      label: 'Cost Centers',
      icon: <TbHomeDollar size={20} />,
      children: [
        { key: routes.cost_center_config, label: 'Config', icon: <GrDocumentConfig size={20} /> },
        { key: routes.cost_center_mapping, label: 'Mapping', icon: <RiTokenSwapLine size={20} /> },
        { key: routes.cost_center_group_standards, label: 'Group Standards', icon: <TbUsersGroup size={20} /> },
        { key: routes.cost_center_productTypes, label: 'Product Types', icon: <TbPackages size={20} /> },
      ],
    },
  ],
};
