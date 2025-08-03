import AddCategoryForm from "../components/templates/AddCategoryForm";
import CategoryList from "../components/templates/CategoryList";

function AdminPage() {
  return (
    <div>
      <CategoryList />
      <AddCategoryForm />
    </div>
  );
}

export default AdminPage;
