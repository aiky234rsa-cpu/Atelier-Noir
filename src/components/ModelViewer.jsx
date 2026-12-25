import { Suspense, Component } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, useGLTF, Stage, Html, useProgress } from "@react-three/drei";

class ModelErrorBoundary extends Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true };
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="pv-model-error">
                    Unable to load 3D model
                </div>
            );
        }

        return this.props.children;
    }
}

function Loader() {
    const { progress } = useProgress();
    return <Html center>{progress.toFixed(0)}%</Html>;
}

function Model({ url }) {
    const { scene } = useGLTF(url);
    return <primitive object={scene} />
}

function ModelViewer({ url, w, h }) {
    return (
        <>
            <div style={{ width: w, height: h, cursor:"-webkit-grab" }}>
                <ModelErrorBoundary>
                    <Canvas camera={{ fov: 45, position: [0, 1, 5] }}>
                        <Suspense fallback={<Loader />}>
                            <Stage environment="city" intensity={0.6} adjustCamera={1.3}>
                                <Model url={url} />
                            </Stage>
                        </Suspense>
                        <OrbitControls
                            makeDefault
                            autoRotate
                            enableZoom={false}
                            enablePan={false}
                        />
                    </Canvas>
                </ModelErrorBoundary>
            </div>
        </>
    );
}

export default ModelViewer