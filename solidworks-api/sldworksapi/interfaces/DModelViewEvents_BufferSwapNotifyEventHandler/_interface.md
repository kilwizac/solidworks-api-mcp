---
type: event
interface: DModelViewEvents_BufferSwapNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [ui]
---

# DModelViewEvents_BufferSwapNotifyEventHandler

Fired from the model view immediately before the buffers are swapped when rendering shaded graphics in OpenGL.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_BufferSwapNotifyEventHandler()
```

## Remarks

The OpenGL context contains matrices such that graphics are drawn correctly relative to the part or top-level assembly, but not any components within the assembly. This event is also sent when the model is in HLR or HLV mode and being dynamically rotated.

This event is sent for any other wireframe repainting. (GDI is used for all other wireframe painting). You can determine if a model is shaded by using IModelView::GetDisplayState.

This event is fired after rendering to Layer0.

NOTE: When SOLIDWORKS renders to a frame, it renders two layers:
      - Layer0: The model, usually shaded, but may be Fast HLR/LG and inactive sketch data.
      - Layer2: Active sketch, annotations, and temporary graphic objects like the reference triad, View Orientation box, and the flyout FeatureManager design tree.

RenderLayer0Notify is fired when SOLIDWORKS renders to Layer0, depending on optimization. GraphicsRenderPostNotify is always fired after rendering to Layer2.

If developing a C++ application, use swViewBufferSwapNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
