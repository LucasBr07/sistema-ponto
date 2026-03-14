function Dashboard() {

  return (

    <div className="app">

      <header className="navbar">

        <h2>PontoPro</h2>

        <nav>
          <a>Dashboard</a>
          <a>Funcionários</a>
          <a>Registro</a>
          <a>Relatórios</a>
        </nav>

      </header>


      <main className="container">

        <h1>Painel de Controle</h1>

        <div className="actions">

          <button className="btn-entrada">
            Registrar Entrada
          </button>

          <button className="btn-saida">
            Registrar Saída
          </button>

        </div>


        <div className="cards">

          <div className="card">
            <h3>Funcionários</h3>
            <p>25</p>
            <span>Total cadastrados</span>
          </div>

          <div className="card">
            <h3>Pontos Hoje</h3>
            <p>18</p>
            <span>Registros hoje</span>
          </div>

          <div className="card">
            <h3>Horas Extras</h3>
            <p>6h</p>
            <span>Aprovadas</span>
          </div>

          <div className="card">
            <h3>Faltas</h3>
            <p>2</p>
            <span>Hoje</span>
          </div>

        </div>


        <div className="table-area">

          <h2>Registros Recentes</h2>

          <table>

            <thead>
              <tr>
                <th>Funcionário</th>
                <th>Entrada</th>
                <th>Saída</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>

              <tr>
                <td>João Silva</td>
                <td>08:00</td>
                <td>17:00</td>
                <td className="ok">Presente</td>
              </tr>

              <tr>
                <td>Maria Souza</td>
                <td>08:10</td>
                <td>-</td>
                <td className="working">Trabalhando</td>
              </tr>

              <tr>
                <td>Carlos Lima</td>
                <td>-</td>
                <td>-</td>
                <td className="absent">Falta</td>
              </tr>

            </tbody>

          </table>

        </div>

      </main>

    </div>

  )

}

export default Dashboard