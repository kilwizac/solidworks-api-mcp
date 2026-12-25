---
type: pattern
title: Features of Components
categories: [documents]
---

# Features of Components

In SOLIDWORKS 2006 and later, if you want to access a feature of an assembly component:
1. Get the model document of the assembly component by calling:
2. - IComponent2::ReferencedConfiguration
   - IComponent2::GetModelDoc
   - IModelDoc2::ShowConfiguration
3. Traverse the FeatureManager design tree to access the feature by calling:
4. - IModelDoc2::FirstFeature
   - IFeature::GetNextFeature
   - IFeature::GetNextSubFeature
5. Call IFeature::GetTypeName to check the type of the feature.
