---
type: event
interface: DSldWorksEvents_DestroyNotifyEventHandler
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [documents]
---

# DSldWorksEvents_DestroyNotifyEventHandler

Sent to an MFC-based or a COM-based DLL add-in when the SOLIDWORKS session is about to be destroyed.

## Signature

```csharp
public delegate System.Int32 DSldWorksEvents_DestroyNotifyEventHandler()
```

## Remarks

This is a pre-notification. Add-ins should not perform any cleanup inside this event.

Use ISwAddin::DisconnectFromSw to perform any cleanup of COM-based DLL add-ins.

If developing a C++ application, use swAppDestroyNotify to register for this notification.

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0
