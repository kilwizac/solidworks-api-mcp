---
type: enum
name: swPropertySheetNotify_e
docset: swconst
member_count: 5
categories: [constants]
---

# swPropertySheetNotify_e

Property sheet notifications.

## Values

| Member | Value | Description |
|---|---|---|
| `swPropertySheetCreateControlNotify` | 5 | CreateControlNotify |
| `swPropertySheetDestroyNotify` | 1 | DestroyNotify |
| `swPropertySheetHelpNotify` | 2 | HelpNotify |
| `swPropertySheetOnCancelNotify` | 4 | OnCancelNotify |
| `swPropertySheetOnOKNotify` | 3 | OnOKNotify |

## Remarks

To receive notifications, a DLL application must register for the notifications by object type. This registration must be done for each instance of a particular object.

For example, in the file in the Visual C++ 6.0 wizard-generated add-in that supports property sheet events (e.g., SwPropertySheet.h), include:

```
BEGIN_SINK_MAP(CSwPropertySheet)
SINK_ENTRY_EX(ID_SWPROPERTYSHEET_EVENTS, DIID_DSwPropertySheetEvents, swPropertySheetCreateControlNotify, CreateControlNotify)
SINK_ENTRY_EX(ID_SWPROPERTYSHEET_EVENTS, DIID_DSwPropertySheetEvents, swPropertySheetDestroyNotify, DestroyNotify)
END_SINK_MAP()
```

If developing a C++ application, use these enumerators to register for notifications for ISWPropertySheet events.
