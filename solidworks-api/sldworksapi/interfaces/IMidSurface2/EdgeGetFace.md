---
type: method
interface: IMidSurface2
member: EdgeGetFace
returns: System.Object
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [geometry]
---

# IMidSurface2.EdgeGetFace

Obsolete. Superseded by IMidSurface3::EdgeGetFace.

## Signature

```csharp
System.Object EdgeGetFace(System.Object EdgeInDisp)
```

## Parameters

- `EdgeInDisp` (System.Object): Midsurface edge

## Return Value

Face on the original solid body

## Remarks

This condition occurs when a reference surface extends to meet one of the faces on the original part body. If the edge specified does not lie on one of the original part body faces, then a NULL is returned.

This edge is not topologically related to the face returned.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMidSurface2.IEdgeGetFace`
