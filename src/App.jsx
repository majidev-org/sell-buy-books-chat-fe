function App() {
	return (
		<>
			{[1, 2, 3].map((m) => {
				return <h1 key={m}>Chat Section</h1>;
			})}
		</>
	);
}

export default App;
