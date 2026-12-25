---
type: enum
name: swFMViewNotify_e
docset: swconst
member_count: 3
categories: [constants]
---

# swFMViewNotify_e

FeatureManager design tree notifications.

## Values

| Member | Value | Description |
|---|---|---|
| `swFMViewActivateNotify` | 1 | ActivateNotify |
| `swFMViewDeactivateNotify` | 2 | DeactivateNotify |
| `swFMViewDestroyNotify` | 3 | DestroyNotify |

## Remarks

To receive notifications, a DLL application must register for the notifications by object type. This registration must be done for each instance of a particular object.

For example, in the file in the Visual C++ 6.0 wizard-generated add-in that supports FeatureManager design tree events (e.g., FeatMgrView.h), include:

```
DECLARE_REGISTRY_RESOURCEID(IDR_FeatMgrView)
BEGIN_SINK_MAP(CFeatMgrView)
SINK_ENTRY_EX(ID_FEATMGRVIEW_EVENTS, DIID_DFeatMgrViewEvents, swFMViewDestroyNotify , DestroyNotify)
SINK_ENTRY_EX(ID_FEATMGRVIEW_EVENTS, DIID_DFeatMgrViewEvents, swFMViewActivateNotify, ActivateNotify)
SINK_ENTRY_EX(ID_FEATMGRVIEW_EVENTS, DIID_DFeatMgrViewEvents, swFMViewDeactivateNotify , DeActivateNotify)
END_SINK_MAP()
```

If developing a C++ application, use these enumerators to register for notifications for IFeatMgrView events.
