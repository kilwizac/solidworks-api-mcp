---
type: property
interface: IFace2
member: INormal
returns: System.Double
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents, geometry]
readonly: false
---

# IFace2.INormal

Gets the unit normal vector for any planar face.

NOTE: This property is a get-only property. Set is not implemented.

## Signature

```csharp
System.Double INormal {get; set;}
```

## Return Value

Pointer to an array of 3 doubles (i,j,k)

## Remarks

This property is read-only.

If the face is not a planar face, then this property returns 0,0,0.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IFace2.Normal`
