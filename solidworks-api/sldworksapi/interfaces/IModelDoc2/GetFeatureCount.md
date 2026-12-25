---
type: method
interface: IModelDoc2
member: GetFeatureCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, features, ui]
---

# IModelDoc2.GetFeatureCount

Gets the number of features in this document.

## Signature

```csharp
System.Int32 GetFeatureCount()
```

## Return Value

Number of features in this document; this number does not include subfeatures

## Remarks

The number of features returned by this method does not include subfeatures. Subfeatures include, for example, mate features within a mategroup, drawing views on a sheet, and so on. One way to identify a subfeature is whether it can be returned by:
- IFeature::GetFirstSubFeature or IFeature::IGetFirstSubFeature
- IFeature::GetNextSubFeature or IFeature::IGetNextSubFeature.

This method returns the number of features returned when traversing the Feature list with IModelDoc2::FirstFeature or IModelDoc2::IFirstFeature and IFeature::GetNextFeature or IFeature::IGetNextFeature. This value may be useful in feature traversal or if accessing the feature by position using IModelDoc2::FeatureByPositionReverse or IModelDoc2::IFeatureByPositionReverse.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Traverse Features By Reverse Position (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Features_By_Reverse_Position_Example_CSharp.htm)
- [Traverse Features By Reverse Position (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Features_By_Reverse_Position_Example_VBNET.htm)
- [Traverse Features By Reverse Position (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Traverse_Features_By_Reverse_Position_Example_VB.htm)
- [Get Features in Reverse Order (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_in_Reverse_Order_Example_CSharp.htm)
- [Get Features in Reverse Order (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_in_Reverse_Order_Example_VBNET.htm)
- [Get Features in Reverse Order (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Features_in_Reverse_Order_Example_VB.htm)
