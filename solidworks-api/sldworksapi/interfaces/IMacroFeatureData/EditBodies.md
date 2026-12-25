---
type: property
interface: IMacroFeatureData
member: EditBodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [features]
readonly: false
---

# IMacroFeatureData.EditBodies

Gets or sets the bodies to be modified by this macro feature.

## Signature

```csharp
System.Object EditBodies {get; set;}
```

## Return Value

Array of bodies

## Remarks

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0

## Examples

- [Cut Body in Half Using Macro Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Cut_Body_in_Half_using_Macro_Feature_Example_VB.htm)

## See Also

- `IMacroFeatureData.GetEditBodiesCount`
- `IMacroFeatureData.IGetEditBodies`
- `IMacroFeatureData.ISetEditBodies`
- `IMacroFeatureData.EnableMultiBodyConsume`
