import { useState } from "react";
import { Upload, Loader2, AlertCircle, CheckCircle2, ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [selectedImage, setSelectedImage] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState<any>(null);
  const { toast } = useToast();

  const handleImageSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: "Erro",
          description: "A imagem deve ter menos de 10MB",
          variant: "destructive",
        });
        return;
      }
      setSelectedImage(file);
      setPreviewUrl(URL.createObjectURL(file));
      setResult(null);
    }
  };

  const analyzeImage = async () => {
    if (!selectedImage) return;

    setIsAnalyzing(true);
    setResult(null);

    try {
      // Convert image to base64
      const reader = new FileReader();
      reader.readAsDataURL(selectedImage);
      
      reader.onloadend = async () => {
        const base64Image = reader.result as string;

        // Simulate AI analysis (you would replace this with actual AI API call)
        setTimeout(() => {
          const mockResult = {
            hasCorrosion: Math.random() > 0.5,
            confidence: Math.floor(Math.random() * 30) + 70,
            severity: ["Leve", "Moderada", "Severa"][Math.floor(Math.random() * 3)],
            affectedArea: Math.floor(Math.random() * 40) + 10,
            recommendations: [
              "Realizar limpeza da superfície",
              "Aplicar revestimento anti-corrosivo",
              "Monitorar periodicamente a área afetada",
            ],
          };
          
          setResult(mockResult);
          setIsAnalyzing(false);
          
          toast({
            title: "Análise Concluída",
            description: "A análise da imagem foi processada com sucesso.",
          });
        }, 3000);
      };
    } catch (error) {
      console.error("Erro na análise:", error);
      toast({
        title: "Erro",
        description: "Ocorreu um erro ao analisar a imagem. Tente novamente.",
        variant: "destructive",
      });
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-2 text-foreground hover:text-primary transition-colors">
              <ArrowLeft className="w-5 h-5" />
              <span className="font-semibold">Voltar ao Site</span>
            </Link>
            <h1 className="text-xl font-bold text-gradient">Dashboard de Análise</h1>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Upload Section */}
          <Card className="border-border bg-card/50 backdrop-blur-sm">
            <CardHeader>
              <CardTitle className="text-2xl text-gradient">Análise de Corrosão com IA</CardTitle>
              <CardDescription>
                Faça upload de uma imagem da superfície metálica para análise automatizada
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center hover:border-primary transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageSelect}
                  className="hidden"
                  id="image-upload"
                />
                <label htmlFor="image-upload" className="cursor-pointer block">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
                  <p className="text-foreground font-medium mb-2">
                    Clique para selecionar uma imagem
                  </p>
                  <p className="text-sm text-muted-foreground">
                    PNG, JPG ou JPEG (máx. 10MB)
                  </p>
                </label>
              </div>

              {previewUrl && (
                <div className="space-y-4">
                  <div className="relative rounded-lg overflow-hidden border border-border">
                    <img
                      src={previewUrl}
                      alt="Preview"
                      className="w-full h-auto max-h-96 object-contain bg-muted"
                    />
                  </div>
                  <Button
                    onClick={analyzeImage}
                    disabled={isAnalyzing}
                    className="w-full bg-primary hover:bg-primary/90"
                  >
                    {isAnalyzing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Analisando...
                      </>
                    ) : (
                      "Analisar Imagem"
                    )}
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>

          {/* Results Section */}
          {result && (
            <Card className="border-border bg-card/50 backdrop-blur-sm animate-fade-in">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  {result.hasCorrosion ? (
                    <>
                      <AlertCircle className="w-6 h-6 text-destructive" />
                      <span className="text-destructive">Corrosão Detectada</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-6 h-6 text-green-500" />
                      <span className="text-green-500">Superfície Saudável</span>
                    </>
                  )}
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="bg-muted/50 rounded-lg p-4">
                    <p className="text-sm text-muted-foreground mb-1">Confiança</p>
                    <p className="text-2xl font-bold text-gradient">{result.confidence}%</p>
                  </div>
                  {result.hasCorrosion && (
                    <>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Severidade</p>
                        <p className="text-2xl font-bold text-gradient">{result.severity}</p>
                      </div>
                      <div className="bg-muted/50 rounded-lg p-4">
                        <p className="text-sm text-muted-foreground mb-1">Área Afetada</p>
                        <p className="text-2xl font-bold text-gradient">{result.affectedArea}%</p>
                      </div>
                    </>
                  )}
                </div>

                {result.hasCorrosion && (
                  <Alert>
                    <AlertCircle className="h-4 w-4" />
                    <AlertDescription>
                      <p className="font-semibold mb-2">Recomendações:</p>
                      <ul className="list-disc list-inside space-y-1">
                        {result.recommendations.map((rec: string, idx: number) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </AlertDescription>
                  </Alert>
                )}
              </CardContent>
            </Card>
          )}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
