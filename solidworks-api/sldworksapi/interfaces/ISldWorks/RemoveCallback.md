---
type: method
interface: ISldWorks
member: RemoveCallback
returns: void
docset: sldworksapi
deprecated: false
since_version: 2005 SP0
categories: [core, documents, ui]
---

# ISldWorks.RemoveCallback

Unregisters a general purpose callback handler.

## Signature

```csharp
void RemoveCallback(System.Int32 Cookie)
```

## Parameters

- `Cookie` (System.Int32): Cookie of callback function to unregister

## Availability

SOLIDWORKS 2005 FCS, Revision Number 14.0

## See Also

- `ISldWorks.CallBack`
- `ISldWorks.SetAddinCallbackInfo`
- `ISldWorks.AddCallback`
