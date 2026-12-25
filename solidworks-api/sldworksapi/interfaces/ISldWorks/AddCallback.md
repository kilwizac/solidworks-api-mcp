---
type: method
interface: ISldWorks
member: AddCallback
returns: void
docset: sldworksapi
deprecated: false
since_version: 2006 SP0
categories: [core, documents, ui]
---

# ISldWorks.AddCallback

Registers a general purpose callback handler.

## Signature

```csharp
void AddCallback(System.Int32 Cookie, System.String CallbackFunction)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW
- `CallbackFunction` (System.String): Name of the function to call (see Remarks)

## Remarks

The callback function has three arguments:

| Callback function parameter name in example | Data Type | Description |
|---|---|---|
| cmd | Integer | Command ID as defined in swAppCallBackCmd_e |
| data | Integer | Data related to the event |
| dsp | LPDISPATCH | Not currently used |

## Availability

SOLIDWORKS 2006 FCS, Revision Number 14.0

## See Also

- `ISldWorks.CallBack`
- `ISldWorks.RemoveCallback`
- `ISldWorks.SetAddinCallbackInfo`
- `ISldWorks.PostMessageToApplication`
