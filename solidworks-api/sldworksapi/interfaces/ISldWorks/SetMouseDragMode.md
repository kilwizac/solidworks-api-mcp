---
type: method
interface: ISldWorks
member: SetMouseDragMode
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2001Plus SP0
categories: [core, documents, ui]
---

# ISldWorks.SetMouseDragMode

Sets the command-mouse mode.

## Signature

```csharp
System.Boolean SetMouseDragMode(System.Int32 Command)
```

## Parameters

- `Command` (System.Int32): Command mode that you want to check as defined in swMouseDragMode_e

## Return Value

True if the specified command mode was set, false if not

## Availability

SOLIDWORKS 2001Plus FCS, Revision Number 10.0

## See Also

- `ISldWorks.GetMouseDragMode`
