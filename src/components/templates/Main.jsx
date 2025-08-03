import { sp } from "../../utils/numbers";
import styles from "./Main.module.css";

function Main({ posts }) {
  const baseURL = import.meta.env.VITE_BASE_URL;
  return (
    <div className={styles.container}>
      {posts?.data.posts.map((post) => {
        <div key={post._id} className={styles.card}>
          <div className={styles.info}>
            <p>{post.title}</p>
            <div>
              <p>{sp(post.amount)} تومان</p>
              <p>{post.city}</p>
            </div>
          </div>
          <img src={`${baseURL}${post.images[0]}`} />
        </div>;
      })}
    </div>
  );
}

export default Main;
