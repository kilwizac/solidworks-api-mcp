---
type: method
interface: IMidSurface3
member: GetFaceCount
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [documents, geometry]
---

# IMidSurface3.GetFaceCount

Gets the number of faces in the midsurface feature.

## Signature

```csharp
System.Int32 GetFaceCount()
```

## Return Value

Number of faces in this midsurface feature, including a null face (separator) between the front and back face, which counts as one face

## Remarks

If more than one reference surface exists in the midsurface feature, then those faces are included in the total.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Insert MidSurface in Component (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_CSharp.htm)
- [Insert MidSurface in Component (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VBNET.htm)
- [Insert MidSurface in Component (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Insert_MidSurface_in_Component_Example_VB.htm)

## See Also

- `IMidSurface3.GetFirstFace`
- `IMidSurface3.GetFirstFaceArray`
- `IMidSurface3.GetNextFace`
- `IMidSurface3.GetNextFaceArray`
- `IMidSurface3.IGetFirstFace`
- `IMidSurface3.IGetFirstFaceArray`
- `IMidSurface3.IGetNextFace`
- `IMidSurface3.IGetNextFaceArray`
- `IMidSurface3.GetFaces`
- `IMidSurface3.IGetFaces`
