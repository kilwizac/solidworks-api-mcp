---
type: property
interface: ISldWorks
member: FrameState
returns: System.Int32
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
readonly: false
---

# ISldWorks.FrameState

Gets or sets the window state (minimum, maximum, or normal) for the SOLIDWORKS window.

## Signature

```csharp
System.Int32 FrameState {get; set;}
```

## Return Value

Window state as defined in swWindowState_e

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## Examples

- [Example on the help page of ISldWorks.FrameState](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.ISldWorks~FrameState.html)

## See Also

- `ISldWorks.FrameHeight`
- `ISldWorks.FrameLeft`
- `ISldWorks.FrameTop`
- `ISldWorks.FrameWidth`
- `IModelView.FrameHeight`
- `IModelView.FrameLeft`
- `IModelView.FrameState`
- `IModelView.FrameTop`
- `IModelView.FrameWidth`
