---
type: method
interface: IModelDoc2
member: SetSceneBkgDIB
returns: void
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.SetSceneBkgDIB

Obsolete. Superseded by IModelDocExtension::SetSceneBkgDIBx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Sets background image described by DIBSECTION data.

## Signature

```csharp
void SetSceneBkgDIB(System.Int32 L_dib)
```

## Parameters

- `L_dib` (System.Int32): DIBSECTION

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

Old background images are deleted automatically.

For more information about DIBSECTION, see Microsoft's documentation.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.GetSceneBkgDIB`
- `IModelDocExtension.GetSceneBkgDIBx64`
- `IModelDoc2.InsertBkgImage`
- `IModelDoc2.DeleteBkgImage`
- `IModelDoc2.SceneBkgImageFileName`
