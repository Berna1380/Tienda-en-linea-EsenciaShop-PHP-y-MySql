<?php
class HomeModel extends Query{
 
    public function __construct()
    {
        parent::__construct();
    }
    public function GetCategorias()
    {
        $sql = "SELECT * FROM categorias";
        return $this->selectAll($sql);
    }
    public function GetNuevosProductos()
    {
        $sql = "SELECT * FROM productos ORDER BY id DESC LIMIT 12";
        return $this->selectAll($sql);
    }
}
?>