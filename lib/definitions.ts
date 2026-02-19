export type Profile = {
    id: string;
    full_name: string | null;
    email: string | null;
    role: 'admin' | 'client';
    created_at: string;
};

export type Produto = {
    id: string;
    nome: string;
    categoria: 'Cama' | 'Mesa' | 'Banho';
    valor: number;
    material: 'Linho' | 'Percal';
    imagem_url: string | null;
    created_at: string; // Since Supabase returns ISO strings
};

export type Pedido = {
    id: string;
    user_id: string;
    status: 'Pendente' | 'Em Produção' | 'Finalizado';
    total: number;
    created_at: string;
};

export type ItemPedido = {
    id: string;
    pedido_id: string;
    produto_id: string;
    custom_text: string | null;
    cor_linha: string | null;
    quantidade: number;
};

export type ItemPedidoComProduto = {
    id: string;
    pedido_id: string;
    produto_id: string;
    custom_text: string | null;
    cor_linha: string | null;
    quantidade: number;
    produtos: {
        nome: string;
        categoria: 'Cama' | 'Mesa' | 'Banho';
    } | null;
};

export type PedidoComDetalhes = {
    id: string;
    user_id: string;
    status: 'Pendente' | 'Em Produção' | 'Finalizado';
    total: number;
    created_at: string;
    profiles: {
        full_name: string | null;
        email: string | null;
    } | null;
    itens_pedido: ItemPedidoComProduto[];
};
