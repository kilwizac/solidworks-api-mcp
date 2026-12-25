---
type: property
interface: ISldWorks
member: FrameTop
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.FrameTop

Gets or sets the top position of the SOLIDWORKS window.

## Signature

```csharp
System.Int32 FrameTop {get; set;}
```

## Return Value

Top position of the SOLIDWORKS window in pixels

## Remarks

This property is valid only if ISldWorks::FrameState is swWindowState_e.swWindowNormal.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.FrameTop](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~FrameTop.html)

## See Also

- `ISldWorks.FrameHeight`
- `ISldWorks.FrameLeft`
- `ISldWorks.FrameWidth`
- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameState`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
