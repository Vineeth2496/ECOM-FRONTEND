import React, { useState } from 'react'
import { MdAddShoppingCart } from 'react-icons/md';
import { useDispatch, useSelector } from 'react-redux';
import Loader from '../../shared/Loader';
import { FaBoxOpen } from 'react-icons/fa';
import { adminProductTableColumn } from '../../helper/tableColumn';
import { DataGrid } from '@mui/x-data-grid';
import { useDashboardProductFilter } from '../../../hooks/useProductFilter';
import Modal from '../../shared/Modal';
import AddProductForm from './AddProductForm';
import DeleteModal from '../../shared/DeleteModal';
import { deleteProduct } from '../../../store/actions';
import toast from 'react-hot-toast';
import ImageUploadForm from './ImageUploadForm';
import ProductViewModal from '../../shared/ProductViewModal';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';

const AdminProducts = () => {
  // const products = [{ "productId": 3, "productName": "Gaming Laptop GX", "image": "http://localhost:8080/images/d883d74e-b0c9-4ddf-8cb9-c6b672f51096.jpg", "description": "High-performance gaming laptop with a 4K display and powerful GPU", "quantity": 30, "price": 1200.0, "discount": 20.0, "specialPrice": 960.0 }, { "productId": 2, "productName": "Wireless Earbuds Pro", "image": "http://localhost:8080/images/58a06b52-3e14-4309-b89c-6bf1aa0bc43d.jpeg", "description": "Noise-cancelling wireless earbuds with advanced sound quality.", "quantity": 199, "price": 80.0, "discount": 15.0, "specialPrice": 68.0 }, { "productId": 1, "productName": "Smartwatch X100", "image": "http://localhost:8080/images/60630b7a-6999-42ab-b4da-77ba00fef337.jpg", "description": "A smartwatch with health tracking, GPS and long battery life.", "quantity": 48, "price": 150.0, "discount": 5.0, "specialPrice": 142.5 }];
  // const pagination = {pageNumber: 0, pageSize: 50, totalElements: 3, totalPages: 1, lastPage: true};
  
  const {products, pagination} = useSelector((state) => state.products);
  const { isLoading, errorMessage } = useSelector((state) => state.errors );
  const [currentPage, setCurrentPage] = useState(
    pagination?.pageNumber + 1 || 1
  );
  const dispatch = useDispatch();

  const [selectedProduct, setSelectedProduct] = useState('');
  const [openUpdateModal, setOpenUpdateModal] = useState(false);
  const [openAddModal, setOpenAddModal] = useState(false);
  const [openDeleteModal, setOpenDeleteModal] = useState(false);
  const [openProductViewModal, setOpenProductViewModal] = useState(false);
  const [openImageUploadModal, setOpenImageUploadModal] = useState(false);

  const [loader, setLoader] = useState(false);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const params = new URLSearchParams(searchParams);
  const pathname = useLocation().pathname;
  const { user } = useSelector((state) => state.auth);
  const isAdmin = user && user?.roles?.includes("ROLE_ADMIN");
  
  useDashboardProductFilter();

  const tableRecords = products?.map((item) => {
  return {
    id: item.productId,
    productName: item.productName,
    description: item.description,
    discount: item.orderStatus,
    image: item.image,
    quantity: item.quantity,
    price: item.price,
    discount: item.discount,
    specialPrice: item.specialPrice,
  }
});
  
const handleEdit = (product) => {
  setSelectedProduct(product);
  setOpenUpdateModal(true);
};

const handleDelete = (product) => {
  setSelectedProduct(product);
  setOpenDeleteModal(true);
  // console.log(`handleDelete ${product.id}`);
};

const handleImageUpload = (product) => {
  setSelectedProduct(product);
  setOpenImageUploadModal(true);
};

const handleProductView = (product) => {
  setSelectedProduct(product);
  setOpenProductViewModal(true);
};

const handlePaginationChange = (paginationModel) => {
    const page = paginationModel.page + 1;
    setCurrentPage(page);
    params.set("page", page.toString());
    navigate(`${pathname}?${params}`)
};
const onDeleteHandler = () => {
  // console.log(`onDeleteHandler ${selectedProduct}`);
  dispatch(deleteProduct(setLoader, selectedProduct?.id, toast, setOpenDeleteModal, isAdmin));
};
  
  const emptyProduct = !products || products?.length === 0;



  return (
    <div>
    <div className='pt-6 pb-10 flex justify-end'>
      <button 
        onClick={() => setOpenAddModal(true)}
        className='bg-custom-blue hover:bg-blue-800 text-white font-semibold py-2 px-4 flex items-center gap-2 rounded-md shadow-md transition-colors hover:text-slate-300 duration-300'>
        <MdAddShoppingCart className='text-xl'/>
        Add Products
      </button>
    </div>

      {!emptyProduct && (
        <h1 className='text-slate-800 text-3xl text-center font-bold pb-6 uppercase '>
          All Products
        </h1>
      )}
      {isLoading ? (
        <Loader />
      ) : (
        <>
        {emptyProduct ? (
          <div className='flex flex-col items-center justify-center text-gray-600 py-10'>
            <FaBoxOpen size={50} className='mb-3'/>
            <h2 className='text-2xl font-semibold'>
              No products created yet
            </h2>
            
          </div>
        ) : (
          <div className='max-w-full'>
            <DataGrid 
              className='w-full'
                rows={tableRecords}
                columns={ adminProductTableColumn(
                  handleEdit,
                  handleDelete,
                  handleImageUpload,
                  handleProductView
                ) }
                paginationMode='server'
                rowCount={pagination?.totalElements || 0}
                initialState={{
                  pagination: {
                    paginationModel: {
                      pageSize: pagination?.pageSize || 10,
                      page: currentPage - 1,
                    },
                  },
                }}
                onPaginationModelChange={handlePaginationChange}
                disableRowSelectionOnClick
                disableColumnResize
                pageSizeOptions={[pagination?.pageSize || 10]}
                pagination
                paginationOptions={{
                  showFirstButton: true,
                  showLastButton: true,
                  hideNextButton: currentPage === pagination?.totalPages,
                }}
              />
          </div>
        )}
        </>
      )}
      <Modal
        open={openUpdateModal || openAddModal}
        setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
        title={openUpdateModal ? "Update Product" : "Add Product"}>
          <AddProductForm 
            setOpen={openUpdateModal ? setOpenUpdateModal : setOpenAddModal}
            product={selectedProduct}
            update={openUpdateModal}
          />
      </Modal>

      <Modal
        open={openImageUploadModal}
        setOpen={setOpenImageUploadModal}
        title={"Add Product Image"}>
          <ImageUploadForm 
            setOpen={setOpenImageUploadModal}
            product={selectedProduct}
          />
      </Modal>

      <DeleteModal
        open={openDeleteModal}
        setOpen={setOpenDeleteModal}
        loader={loader}
        title="Delete Product" 
        onDeleteHandler={onDeleteHandler}
        />
      <ProductViewModal 
        open={openProductViewModal}
        setOpen={setOpenProductViewModal}
        product={selectedProduct}
      />

    </div>
  )
}

export default AdminProducts