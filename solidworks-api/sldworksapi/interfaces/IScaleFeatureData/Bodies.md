---
type: property
interface: IScaleFeatureData
member: Bodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2003 SP0
categories: [features]
readonly: false
---

# IScaleFeatureData.Bodies

Gets or sets whether the bodies are scaled in a multibody part.

## Signature

```csharp
System.Object Bodies {get; set;}
```

## Return Value

Array of bodies that are scaled

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2003 FCS, Revision Number 11.0

## Examples

- [Get Faces Affected By Scale Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Get_Faces_Affected_by_Scale_Feature_Example_VB.htm)

## See Also

- `IScaleFeatureData.GetBodiesCount`
- `IScaleFeatureData.IGetBodies`
- `IScaleFeatureData.ISetBodies`
