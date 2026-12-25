---
type: property
interface: IDeleteBodyFeatureData
member: Bodies
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
readonly: false
---

# IDeleteBodyFeatureData.Bodies

Gets or sets the bodies to delete or keep.

## Signature

```csharp
System.Object Bodies {get; set;}
```

## Return Value

Array of bodies to delete or keep

## Remarks

Call IDeleteBodyFeatureData::KeepBodies to specify whether to keep or delete the bodies.

See Accessing Selections that Define Features for additional details on using this property.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IDeleteBodyFeatureData.GetBodiesCount`
- `IDeleteBodyFeatureData.IGetBodies`
- `IDeleteBodyFeatureData.ISetBodies`
