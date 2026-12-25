---
type: enum
name: swTaskPaneNotify_e
docset: swconst
member_count: 4
categories: [constants]
---

# swTaskPaneNotify_e

Task Pane notifications.

## Values

| Member | Value | Description |
|---|---|---|
| `swAppTaskPaneActivateNotify` | 1 | ActivateNotify |
| `swAppTaskPaneDeactivateNotify` | 2 | DeactivateNotify |
| `swAppTaskPaneDestroyNotify` | 3 | DestroyNotify |
| `swAppTaskPaneToolbarButtonClicked` | 4 | ToolbarButtonClicked |

## Remarks

To receive notifications, a DLL application must register for the notifications by object type. This registration must be done for each instance of a particular object.

For example, in the file in the Visual C++ 6.0 wizard-generated add-in that supports Task Pane events (e.g., Taskpane.h, include:

```
DECLARE_REGISTRY_RESOURCEID(IDR_TaskPane)
BEGIN_SINK_MAP(CTaskPane)
SINK_ENTRY_EX(ID_TASKPANE_EVENTS, DIID_DTaskpaneViewEvents, swAppTaskPaneDestroyNotify, DestroyNotify)
SINK_ENTRY_EX(ID_TASKPANE_EVENTS, DIID_DTaskpaneViewEvents, swAppTaskPaneActivateNotify, ActivateNotify)
SINK_ENTRY_EX(ID_TASKPANE_EVENTS, DIID_DTaskpaneViewEvents, swAppTaskPaneDeactivateNotify, DeActivateNotify)
END_SINK_MAP()
```

If developing a C++ application, use these enumerators to register for notifications for the ITaskpaneView events.
