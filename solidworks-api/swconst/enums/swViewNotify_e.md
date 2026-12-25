---
type: enum
name: swViewNotify_e
docset: swconst
member_count: 14
categories: [constants]
---

# swViewNotify_e

Model view notifications.

## Values

| Member | Value | Description |
|---|---|---|
| `swViewBufferSwapNotify` | 5 | BufferSwapNotify |
| `swViewChangeNotify` | 2 | ViewChangeNotify |
| `swViewDestroyNotify` |  | Obsolete |
| `swViewDestroyNotify2` | 6 | DestroyNotify2 |
| `swViewDisplayModeChangePostNotify` | 13 | DisplayModeChangePostNotify |
| `swViewDisplayModeChangePreNotify` | 12 | DisplayModeChangePreNotify |
| `swViewGraphicsRenderPostNotify` | 11 | GraphicsRenderPostNotify |
| `swViewPerspectiveViewNotify` | 7 | PerspectiveViewNotify |
| `swViewPrintNotify` |  | Obsolete |
| `swViewPrintNotify2` | 14 | PrintNotify2 |
| `swViewRenderLayer0Notify` | 8 | RenderLayerNotify |
| `swViewRepaintNotify` | 1 | RepaintNotify |
| `swViewRepaintPostNotify` | 4 | RepaintPostNotify |
| `swViewUserClearSelectionsNotify` | 9 | UserClearSelectionsNotify |

## Remarks

To receive notifications, a DLL application must register for the notifications by object type. This registration must be done for each instance of a particular object.

For example, in the file in the Visual C++ 6.0 wizard-generated add-in that supports model view events (e.g., DocView.h), include:

```
BEGIN_SINK_MAP(CDocView)
SINK_ENTRY_EX(ID_MODELVIEW_EVENTS, DIID_DModelViewEvents, swViewDestroyNotify, DestroyNotify)
SINK_ENTRY_EX(ID_MODELVIEW_EVENTS, DIID_DModelViewEvents, swViewRepaintNotify, RepaintNotify)
END_SINK_MAP()
```

If developing a C++ application, use these enumerators to register for notifications for the IModelView events.
