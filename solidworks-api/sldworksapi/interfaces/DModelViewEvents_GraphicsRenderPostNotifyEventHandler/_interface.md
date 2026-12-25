---
type: event
interface: DModelViewEvents_GraphicsRenderPostNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [ui]
---

# DModelViewEvents_GraphicsRenderPostNotifyEventHandler

Fired after all SOLIDWORKS graphics are drawn, including SOLIDWORKS model, sketch, dimension, and annotation graphics.

## Signature

```csharp
public delegate System.Int32 DModelViewEvents_GraphicsRenderPostNotifyEventHandler()
```

## Remarks

This event:
- is always fired after rendering to Layer2. Depending on optimization:
  - RenderLayer0Notify is fired when SOLIDWORKS renders to Layer0.
  - BufferSwapNotify is fired after rendering to Layer0.
- allows third-party applications to draw graphics in the SOLIDWORKS model window without worrying about SOLIDWORKS graphics being drawn over them.
- does not support depth buffering.

If developing a C++ application, use swViewGraphicsRenderPostNotify to register for this notification.

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0
