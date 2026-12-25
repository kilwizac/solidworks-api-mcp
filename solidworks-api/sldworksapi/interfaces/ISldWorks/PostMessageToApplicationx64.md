---
type: method
interface: ISldWorks
member: PostMessageToApplicationx64
returns: void
docset: sldworksapi
deprecated: false
since_version: 2011 SP0
categories: [core, documents, ui]
---

# ISldWorks.PostMessageToApplicationx64

Posts a message to the application that invoked this method in 64-bit applications.

## Signature

```csharp
void PostMessageToApplicationx64(System.Int32 Cookie, System.Int64 UserData)
```

## Parameters

- `Cookie` (System.Int32): Cookie specified in ISwAddin::ConnectToSW
- `UserData` (System.Int64): Additional message-specific information defined by the application

## Remarks

This method is only available through early binding and with 64-bit versions of the SOLIDWORKS Design software.

## Availability

SOLIDWORKS 2011 FCS, Revision Number 19.0

## See Also

- `ISldWorks.PostMessageToApplication`
