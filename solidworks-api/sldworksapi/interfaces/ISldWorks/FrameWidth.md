---
type: property
interface: ISldWorks
member: FrameWidth
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.FrameWidth

Gets or sets the width of the frame of the SOLIDWORKS window.

## Signature

```csharp
System.Int32 FrameWidth {get; set;}
```

## Return Value

Width of the SOLIDWORKS window in pixels

## Remarks

This property is valid only if ISldWorks::FrameState is swWindowState_e.swWindowNormal.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.FrameWidth](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~FrameWidth.html)

## See Also

- `ISldWorks.FrameHeight`
- `ISldWorks.FrameLeft`
- `ISldWorks.FrameTop`
- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameState`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
