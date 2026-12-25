---
type: method
interface: IFeature
member: MakeSubFeature
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
---

# IFeature.MakeSubFeature

Makes a feature become a subfeature of this feature.

## Signature

```csharp
System.Boolean MakeSubFeature(Feature SubFeature)
```

## Parameters

- `SubFeature` (Feature): Pointer to the feature to become a subfeature

## Return Value

True if the feature becomes a subfeature, false if not

## Remarks

- This method is not supported in assembly documents.
- This method can only be used to make subfeatures to a macro feature.
- The feature and subfeature must have a parent-child relationship. If the subfeature is a reference plane, then the feature and subfeatures of the feature are the only parents of the subfeature to be inserted.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Create Macro Feature Subfeature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Create_Macro_Feature_Subfeature_Example_VB.htm)

## See Also

- `IFeature.GetFirstSubFeature`
- `IFeature.GetNextSubFeature`
- `IFeature.IGetFirstSubFeature`
- `IFeature.IGetNextSubFeature`
