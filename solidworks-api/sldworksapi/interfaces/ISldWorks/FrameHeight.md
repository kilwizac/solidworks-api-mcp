---
type: property
interface: ISldWorks
member: FrameHeight
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.FrameHeight

Get or sets the height of the SOLIDWORKS window.

## Signature

```csharp
System.Int32 FrameHeight {get; set;}
```

## Return Value

Height of the SOLIDWORKS window in pixels

## Remarks

This property is valid only if ISldWorks::FrameState is swWindowState_e.swWindowNormal.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.FrameHeight](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~FrameHeight.html)

## See Also

- `ISldWorks.FrameLeft`
- `ISldWorks.FrameTop`
- `ISldWorks.FrameWidth`
- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameState`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
