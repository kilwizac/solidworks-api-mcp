---
type: method
interface: IMidSurface2
member: GetFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [geometry]
---

# IMidSurface2.GetFaceCount

Obsolete. Superseded by IMidSurface3::GetFaceCount.

## Signature

```csharp
System.Int32 GetFaceCount()
```

## Return Value

Number of faces in this midsurface feature

## Remarks

If more than one reference surface exists in the midsurface feature, then those faces are included in the total count returned.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IMidSurface2.GetFirstFace`
- `IMidSurface2.IGetFirstFace`
- `IMidSurface2.GetNextFace`
- `IMidSurface2.IGetNextFace`
- `IMidSurface2.GetFirstFaceArray`
- `IMidSurface2.GetNextFaceArray`
- `IMidSurface2.IGetFirstFaceArray`
- `IMidSurface2.IGetNextFaceArray`
