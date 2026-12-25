---
type: method
interface: IDeleteBodyFeatureData
member: GetBodiesCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [features, geometry]
---

# IDeleteBodyFeatureData.GetBodiesCount

Gets the number of bodies to delete or keep.

## Signature

```csharp
System.Int32 GetBodiesCount()
```

## Return Value

Number of bodies

## Remarks

Call this method before calling IDeleteBodyFeautre::IGetBodies to determine the size of the array.

## Availability

SOLIDWORKS 2005 SP0 and later

## Examples

- [IDeleteBodyFeatureData](https://help.solidworks.com/2026/english/api/sldworksapi/SOLIDWORKS.Interop.sldworks~SOLIDWORKS.Interop.sldworks.IDeleteBodyFeatureData.html)

## See Also

- `IDeleteBodyFeatureData.ISetBodies`
- `IDeleteBodyFeatureData.Bodies`
