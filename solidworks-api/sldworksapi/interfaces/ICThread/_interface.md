---
type: interface
interface: ICThread
docset: sldworksapi
deprecated: false
since_version: unknown
categories: [dimensions]
---

# ICThread

Allows access to a cosmetic thread.

## Remarks

A cosmetic thread annotation in a drawing is typically associated with a cosmetic thread feature in the underlying model. The name of the annotation is the same as the name of the feature.

Use:
1. IAnnotation::GetName to get the name of the CThread annotation in the drawing.
2. IPartDoc::FeatureByName or IPartDoc::IFeatureByName with that name, to get that feature in the model.
3. ICosmeticThreadFeatureData to access the cosmetic thread model data once you have the feature.

## Examples

- [Get Patterned Cosmetic Thread Annotations Data (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_CSharp.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VBNET.htm)
- [Get Patterned Cosmetic Thread Annotations Data (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Patterned_Cosmetic_Thread_Annotations_Data_Example_VB.htm)

## See Also

- `IModelDocExtension.HasLegacyCThreads`

## Accessors

- `IAnnotation.GetSpecificAnnotation`
- `IAnnotation.IGetSpecificAnnotation`
- `ICThread.GetNext`
- `ICThread.IGetNext`
- `IView.GetFirstCThread`
- `IView.IGetFirstCThread`
- `IView.GetCThreads`
- `IView.IGetCThreads`
