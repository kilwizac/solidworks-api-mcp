---
type: method
interface: IModelDoc2
member: BlankRefGeom
returns: void
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.BlankRefGeom

Hides the selected reference geometry in the graphics window.

## Signature

```csharp
void BlankRefGeom()
```

## Remarks

If you select a reference plane and then call this method, the plane is invisible in the graphics area. This method has the same effect as right-clicking an item and selecting Hide on the shortcut menu.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## Examples

- [Create Replace Face Feature (C#)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_CSharp.htm)
- [Create Replace Face Feature (VB.NET)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_VBNET.htm)
- [Create Replace Face Feature (VBA)](https://help.solidworks.com/2026/english/api/sldworksapi/Replace_Face_Example_VB.htm)

## See Also

- `IModelDoc2.UnBlankRefGeom`
