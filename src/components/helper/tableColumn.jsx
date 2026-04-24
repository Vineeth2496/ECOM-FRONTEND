import { FaEdit, FaEye, FaImage, FaTrashAlt } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";

export const adminOrderTableColumn = (handleEdit) => [
  { 
    sortable: false,
    disableColumnMenu: true,
    field: "id",
    headerName: "orderId",
    minWidth: 180,
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='text-center'>Order ID</span>
   },
  {
    // Column for customer email
    disableColumnMenu: true,
    field: "email",
    headerName: "Email",
    width: 250,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span className='text-center'>Email</span>
  },
  {
    // Column for showing total amount of the order
    disableColumnMenu: true,
    field: "totalAmount",
    headerName: "Total Amount",
    width: 200,
    align: "center",
    editable: false,
    sortable: true,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span className='text-center'>Total Amount</span>
  },
  {
    // Column to display order status (e.g., Pending, Shipped).
    disableColumnMenu: true,
    field: "status",
    headerName: "Status",
    width: 200,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span className='text-center'>Status</span>
  },
  {
    // Column for order creation date.
    disableColumnMenu: true,
    field: "date",
    headerName: "Order Date",
    width: 200,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span className='text-center'>Order Date</span>
  },
    {
    // Column action column with an "Edit" button.
    
    field: "action",
    headerName: "Action",
    width: 250,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center",
    cellClassName: "text-slate-700 font-normal",
    renderHeader: (params) => <span className='text-center'>Acton</span>,
    renderCell: (params) => {
      return(
        <div className='flex justify-center items-center space-x-2 h-full pt-2'>
          <button 
            onClick={() => handleEdit(params.row)}
            className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md'>
            <FaEdit className='mr-2' />
            Edit
          </button>
        </div>
      );
    },
  },
];


export const adminProductTableColumn = (
  handleEdit,
  handleDelete,
  handleImageUpload,
  handleProductView
) => [
  { 
    sortable: false,
    disableColumnMenu: true,
    field: "id",
    headerName: "ID",
    minWidth: 200,
    headerAlign: "center",
    align: "center",
    editable: false,
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='text-center'>Product ID</span>
   },
  {
    disableColumnMenu: true,
    field: "productName",
    headerName: "Product Name",
    width: 260,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span>Product Name</span>,
  },
  {
    disableColumnMenu: true,
    field: "price",
    headerName: "Price",
    minWidth: 200,
    align: "center",
    editable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='text-center'>Price</span>
  },
  {
    disableColumnMenu: true,
    field: "quantity",
    headerName: "Quantity",
    minWidth: 200,
    align: "center",
    editable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='text-center'>Quantity</span>
  },
  {
    
    disableColumnMenu: true,
    field: "specialPrice",
    headerName: "Special Price",
    minWidth: 200,
    align: "center",
    editable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='text-center'>Special Price</span>
  },
  {
    sortable: false,     
    disableColumnMenu: true,
    field: "description",
    headerName: "Description",
    width: 200,
    align: "center",
    editable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='ps-10'>Description</span>
  },
  {
    sortable: false,     
    disableColumnMenu: true,
    field: "image",
    headerName: "Image",
    width: 200,
    align: "center",
    editable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className='ps-10'>Image</span>
  },
    {    
    field: "action",
    headerName: "Action",
    width: 400,
    align: "center",
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center",
    cellClassName: "text-slate-700 font-normal",
    renderHeader: (params) => <span className='text-center'>Acton</span>,
    renderCell: (params) => {
      return(
        <div className='flex justify-center items-center space-x-2 h-full pt-2'>
          <button 
            onClick={() => handleImageUpload(params.row)}
            className='flex items-center bg-green-500 hover:bg-green-700  text-white px-4 px-4 h-9 rounded-md'>
            <FaImage className='mr-2' />
            Image
          </button>

          <button 
            onClick={() => handleEdit(params.row)}
            className='flex items-center bg-blue-500 text-white px-4 h-9 rounded-md'>
            <FaEdit className='mr-2' />
            Edit
          </button>
          
          <button 
            onClick={() => handleDelete(params.row)}
            className='flex items-center bg-red-500 text-white px-4 h-9 rounded-md'>
            <FaTrashAlt className='mr-2' />
            Delete
          </button>

          <button 
            onClick={() => handleProductView(params.row)}
            className='flex items-center bg-slate-800 text-white px-4 h-9 rounded-md'>
            <FaEye className='mr-2' />
            View
          </button>

        </div>
      );
    },
  },
];


export const categoryTableColumns = (handleEdit, handleDelete) => [
  {
    sortable: false,
    disableColumnMenu: true,
    field: "id",
    headerName: "CategoryId",
    minWidth: 300,
    headerAlign: "center",
    align: "center",
    editable: false,
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className="text-center">CategoryId</span>,
  },
  {
    disableColumnMenu: true,
    field: "categoryName",
    headerName: "Category Name",
    align: "center",
    width: 400,
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border ",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span>Category Name</span>,
  },

  {
    field: "action",
    headerName: "Action",
    headerAlign: "center",
    editable: false,
    headerClassName: "text-black font-semibold text-center",
    cellClassName: "text-slate-700 font-normal",
    sortable: false,
    width: 400,
    renderHeader: (params) => <span>Action</span>,
    renderCell: (params) => {
      return (
        <div className="flex justify-center space-x-2 h-full pt-2">
          <button
            onClick={() => handleEdit(params.row)}
            className="flex items-center bg-blue-500 text-white px-4 h-9 rounded-md "
          >
            <FaEdit className="mr-2" />
            Edit
          </button>

          {/* Delete Button */}
          <button
            onClick={() => handleDelete(params.row)}
            className="flex items-center bg-red-500 text-white px-4   h-9 rounded-md"
          >
            <FaTrashAlt className="mr-2" />
            Delete
          </button>
        </div>
      );
    },
  },
];


//table column for seller in admin panel
export const sellerTableColumns = [
  {
    disableColumnMenu: true,
    field: "id",
    headerName: "ID",
    minWidth: 400,
    headerAlign: "center",
    align: "center",
    editable: false,

    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className="text-center">SellerID</span>,
  },
  {
    disableColumnMenu: true,
    field: "username",
    headerName: "UserName",
    minWidth: 400,
    headerAlign: "center",
    align: "center",
    editable: false,
    sortable: false,
    headerClassName: "text-black font-semibold border",
    cellClassName: "text-slate-700 font-normal border",
    renderHeader: (params) => <span className="text-center">UserName</span>,
  },
  {
    disableColumnMenu: true,
    field: "email",
    headerName: "Email",
    align: "center",
    width: 400,
    editable: false,
    sortable: false,
    headerAlign: "center",
    headerClassName: "text-black font-semibold text-center border ",
    cellClassName: "text-slate-700 font-normal border text-center",
    renderHeader: (params) => <span>Email</span>,
    renderCell: (params) => {
      return (
        <div className="flex items-center justify-center gap-1">
          <span>
            <MdOutlineEmail className="text-slate-700 text-lg" />
          </span>
          <span>{params?.row?.email}</span>
        </div>
      );
    },
  },
];