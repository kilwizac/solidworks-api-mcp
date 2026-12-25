---
type: property
interface: ILinearPatternFeatureData
member: StructureSystemToPatternArray
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [features]
readonly: false
---

# ILinearPatternFeatureData.StructureSystemToPatternArray

Gets or sets the structure systems to pattern in this linear pattern feature.

## Signature

```csharp
System.Object StructureSystemToPatternArray {get; set;}
```

## Return Value

Array of IStructureSystemFolders

## Remarks

This property is valid only if ILinearPatternFeatureData::BodyPattern is true.

Use the setter of this property to change structure systems only after the linear pattern feature has been created.

Before using this property in .NET code, read IDispatch Object Arrays as Input in .NET. To remove a structure system from the pattern, set this property to a DispatchWrapper array containing one null element.

For more information, see the SOLIDWORKS Design user-interface help > Weldments and Structure System > Pattern and Mirror Support topic.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

- [Example on the help page of ILinearPatternFeatureData.StructureSystemToPatternArray](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ILinearPatternFeatureData~StructureSystemToPatternArray.html)
