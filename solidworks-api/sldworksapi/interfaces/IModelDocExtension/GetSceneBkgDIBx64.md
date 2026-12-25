---
type: method
interface: IModelDocExtension
member: GetSceneBkgDIBx64
returns: System.Int64
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [core, ui]
---

# IModelDocExtension.GetSceneBkgDIBx64

Gets the background image as DIBSECTION in 64-bit applications.

## Signature

```csharp
System.Int64 GetSceneBkgDIBx64()
```

## Return Value

Background image as DIBSECTION

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

The memory for the image bits (DIBSECTION.dsBm.bmBits) and this structure are allocated by the SOLIDWORKS Design application and must be deleted by the caller.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## See Also

- `IModelDocExtension.SetSceneBkgDIBx64`
- `IModelDoc2.GetSceneBkgDIB`
- `IModelDoc2.SetSceneBkgDIB`
- `IModelDoc2.InsertBkgImage`
- `IModelDoc2.SceneBkgImageFileName`
