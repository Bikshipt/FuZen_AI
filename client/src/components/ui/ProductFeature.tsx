interface Feature {
  icon: React.ElementType;
  title: string;
  description: string;
  bgColor: string;
  iconColor: string;
}

interface ProductFeatureProps {
  feature: Feature;
}

export default function ProductFeature({ feature }: ProductFeatureProps) {
  return (
    <li className="flex">
      <div className="flex-shrink-0">
        <div className={`flex items-center justify-center h-12 w-12 rounded-md ${feature.bgColor} ${feature.iconColor}`}>
          <feature.icon className="h-6 w-6" />
        </div>
      </div>
      <div className="ml-4">
        <h4 className="text-lg font-medium text-white">{feature.title}</h4>
        <p className="mt-1 text-slate-400">{feature.description}</p>
      </div>
    </li>
  );
}
