---
type: property
interface: IShellFeatureData
member: FacesRemovedCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [features, geometry]
readonly: true
---

# IShellFeatureData.FacesRemovedCount

Gets the number of faces removed in this shell feature.

## Signature

```csharp
System.Int32 FacesRemovedCount {get;}
```

## Return Value

Number of removed faces

## Remarks

Call this property before calling IShellFeatureData::IGetFacesRemoved to get the size of the array for that method.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

See the IShellFeatureData examples.

## See Also

- `IShellFeatureData.ISetFacesRemoved`
- `IShellFeatureData.FacesRemoved`
