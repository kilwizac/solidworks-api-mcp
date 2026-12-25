---
type: method
interface: IModelDocExtension
member: SetSceneBkgDIBx64
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP2
categories: [core, ui]
---

# IModelDocExtension.SetSceneBkgDIBx64

Sets the background image in 64-bit applications.

## Signature

```csharp
void SetSceneBkgDIBx64(System.Int64 L_dib)
```

## Parameters

- `L_dib` (System.Int64): Background image as DIBSECTION

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

Old background images are deleted automatically.

For more information about DIBSECTION, see MicroSoft's documentation.

## Availability

SOLIDWORKS 2006 SP2, Revision Number 14.2

## See Also

- `IModelDocExtension.GetSceneBkgDIBx64`
- `IModelDoc2.GetSceneBkgDIB`
- `IModelDoc2.SetSceneBkgDIB`
- `IModelDoc2.InsertBkgImage`
- `IModelDoc2.SceneBkgImageFileName`
