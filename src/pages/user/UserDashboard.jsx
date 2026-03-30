import Sidebar from "../../components/Sidebar";

export default function UserDashboard() {
  // 30 sample products with images
  const products = [
    { id: 1, name: "Zinger Burger", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT6G52Co8FCKdUL779h7OWmBjWLd64E05y4iQ&s" },
    { id: 2, name: "Fries", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhyyK3vkbwa4btTbtFuWYAv3BRSFhLIIdQmA&s" },
    { id: 3, name: "Cold Drink", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRiFg8xAxADTOXto6UntGguvQ8VOI9eNlDg9w&s" },
    { id: 4, name: "Cheese Burger", price: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmNsMACepHfmm_r6iS3x56D7nwwsUAhe4RJg&s" },
    { id: 5, name: "Chicken Sandwich", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQA6te-hLWS36Vu_I7pJRmtaeyPo6oFFKVP_g&s" },
    { id: 6, name: "Veggie Pizza", price: 600, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTaBqtszEadNMiZGHdXAViPK82HppPRTwFBZA&s" },
    { id: 7, name: "Pepperoni Pizza", price: 650, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSXI_Ua2jMB71abWMT7ekTLu2hlGyubFT7rTg&s" },
    { id: 8, name: "Hotdog", price: 250, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQHeLkcqgOn3kYqsOfP0m7pfCNh2OOQXuL4hg&s" },
    { id: 9, name: "Chicken Wings", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUgxkqDnV008d1D_HM5Gckb9_TsdyPUeyR_w&s" },
    { id: 10, name: "Nuggets", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTBClqvj7ykooJhE2TigBHFJ7wNu1Mm66MaLQ&s" },
    { id: 11, name: "French Toast", price: 200, img: "https://cdn.loveandlemons.com/wp-content/uploads/2024/08/french-toast-recipe-500x500.jpg" },
    { id: 12, name: "Pasta", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ9V7S_oW8He6mjk42wrWC3pqPtNHrOk2yiVg&s" },
    { id: 13, name: "Salad", price: 250, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQa7SstcVQ8IkIndP-K9E2J2Tm2tt9hogq1Gg&s" },
    { id: 14, name: "Coffee", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSqZoe4singAQUmFXw2NBvG1P_DailrK514QQ&s" },
    { id: 15, name: "Muffin", price: 120, img: "https://www.lifeloveandsugar.com/wp-content/uploads/2025/04/Chocolate-Muffins2.jpg" },
    { id: 16, name: "Chocolate Cake", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTuxJU6uv_6PClyFkPEAGFa3zTpGMRJ7in24w&s" },
    { id: 17, name: "Ice Cream", price: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTe8RhHd2739jacktd3dJDhp0JAIBHwknjzMQ&s" },
    { id: 18, name: "Donut", price: 100, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTOLfbKpeIQjqJIF0eOEg9JKMwuUNCBQn6jYw&s" },
    { id: 19, name: "Cupcake", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYlFG9YffauZHD8oKWxgz_dXf32a0zR0vDIg&s" },
    { id: 20, name: "Lemonade", price: 120, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRyk8Vs1ytFLhX_2ctZ2DltALKeSDtnfk0Jtg&s" },
    { id: 21, name: "Paneer Burger", price: 450, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPzl0zb81d3VCiP6TZWFZpZeBGbRMF4VCBIg&s" },
    { id: 22, name: "Veg Sandwich", price: 300, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRA7gTGUIQXD0MXpRIdGWQLlI2tavyPeB76Sg&s" },
    { id: 23, name: "Masala Fries", price: 170, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR2Jq1vJK8ognl8YY2cyz7rgFlvavQ_p6vUfA&s" },
    { id: 24, name: "Chicken Biryani", price: 500, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQzMWeSuJnrL81EHdVFc8L3f1Oa3gzAgR5o3w&s" },
    { id: 25, name: "Veg Biryani", price: 400, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRCuews3XMFke7ZHARl10bbn5LWZRu9gxdwKw&s" },
    { id: 26, name: "Spring Roll", price: 150, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQLoWZA0UgukfVwaPn8IYFGd_v_weg2dC-Kfw&s" },
    { id: 27, name: "Samosa", price: 50, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQwicPqT0OXsKdplnTqgUd0F80LtSujQ9AcAQ&s" },
    { id: 28, name: "Pakora", price: 80, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQYAZFbP5j0RQkk6yrHij2Pbmb2VjmMI7aa2g&s" },
    { id: 29, name: "Chicken Shawarma", price: 350, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvxPRAtF9TcyeartwxAdgdrR1pKEP9b_4DqA&s" },
    { id: 30, name: "Falooda", price: 200, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvaqx2ZJ7UL0MTKEoEeFsz55bouOKwHRm91w&s" },
  ];

  return (
    <div>
      <Sidebar role="user" />
      <div style={{ marginLeft: "240px", padding: "20px" }}>
        <h2>User Dashboard</h2>

        {/* Products Grid */}
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))", gap: "20px", marginTop: "20px" }}>
          {products.map(product => (
            <div key={product.id} style={{ border: "1px solid #1976d2", borderRadius: "8px", overflow: "hidden", background: "#fff" }}>
              <img src={product.img} alt={product.name} style={{ width: "100%", height: "150px", objectFit: "cover" }} />
              <div style={{ padding: "10px" }}>
                <h4>{product.name}</h4>
                <p>Price: ₹{product.price}</p>
                <button style={{ padding: "8px 12px", background: "#1976d2", color: "#fff", border: "none", borderRadius: "4px", cursor: "pointer" }}>
                  Order Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}