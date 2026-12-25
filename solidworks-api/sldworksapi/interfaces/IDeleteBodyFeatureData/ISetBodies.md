---
type: method
interface: IDeleteBodyFeatureData
member: ISetBodies
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IDeleteBodyFeatureData.ISetBodies

Sets the bodies to delete.

## Signature

```csharp
void ISetBodies(System.Int32 Count, ref Body2 Bodies)
```

## Parameters

- `Count` (System.Int32): Number of bodies
- `Bodies` (Body2):

  - in-process, unmanaged C++: Pointer to an array of IBody2 objects of size count

  - VBA, VB.NET, C#, and C++/CLI: Not supported
    See In-process Methods for details about this type of method.

## Remarks

See Accessing Selections that Define Features for additional details on using this method.

## Availability

SOLIDWORKS 2005 FCS, Revision Number 13.0

## See Also

- `IDeleteBodyFeatureData.GetBodiesCount`
- `IDeleteBodyFeatureData.IGetBodies`
- `IDeleteBodyFeatureData.Bodies`
