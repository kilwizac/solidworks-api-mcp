---
type: method
interface: IModelDoc2
member: GetSceneBkgDIB
returns: System.Int32
docset: sldworksapi
deprecated: true
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# IModelDoc2.GetSceneBkgDIB

Obsolete. Superseded by IModelDocExtension::GetSceneBkgDIBx64.

This method is unsafe to use with 64-bit SOLIDWORKS, i.e. all versions since SOLIDWORKS 2016.

The 32-bit integer returned may be to small to contain the 64-bit window handle/pointer, and will be truncated silently. A critical exception will occur sometime later, when the truncated handle/pointer is used.

Gets background image as a LPDIBSECTION.

## Signature

```csharp
System.Int32 GetSceneBkgDIB()
```

## Return Value

Background image as DIBSECTION

## Remarks

All applications are required to be compatible with SOLIDWORKS x64. You must replace all calls to 32-bit only APIs with calls to their 64-bit safe counterparts.

See Eliminating 32-bit only API use for more information.

The memory for the image bits (DIBSECTION.dsBm.bmBits) and this structure are allocated by the SOLIDWORKS Design application and must be deleted by the caller.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `IModelDoc2.SetSceneBkgDIB`
- `IModelDocExtension.SetSceneBkgDIBx64`
- `IModelDoc2.SceneBkgImageFileName`
- `IModelDoc2.InsertBkgImage`
- `IModelDoc2.DeleteBkgImage`
