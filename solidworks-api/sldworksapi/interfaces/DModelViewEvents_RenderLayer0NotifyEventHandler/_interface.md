---
type: event
interface: DModelViewEvents_RenderLayer0NotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2007 SP0
categories: [ui]
---

# DModelViewEvents_RenderLayer0NotifyEventHandler

Fired whenever SOLIDWORKS renders to Layer0.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_RenderLayer0NotifyEventHandler()
```

## Remarks

This event allows you to render the model instead of SOLIDWORKS rendering the model. If the return value from the event is S_FALSE, then SOLIDWORKS will not render to Layer0, but will render to Layer1.

NOTE: When SOLIDWORKS renders to a frame, it renders two layers:
      - Layer0: The model, usually shaded, but may be Fast HLR/LG and inactive sketch data.
      - Layer2: Active sketch, annotations, and temporary graphic objects like the reference triad, View Orientation box, and the flyout FeatureManager design tree.

This event is not sent if swViewRepaintNotify returns S_FALSE. Also, if swViewRenderLayer0Notify returns S_FALSE, then swViewBufferSwapNotify is not sent.

BufferSwapNotify is fired after rendering to Layer0, depending on optimization. GraphicsRenderPostNotify is always fired after rendering to Layer2.

Prior to the event, the graphics area is cleared and the model view's xform is set.

If developing a C++ application, use swViewRenderLayer0Notify to register for this notification.

## Availability

SOLIDWORKS 2007 FCS, Revision Number 15.0
