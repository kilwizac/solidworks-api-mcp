---
type: method
interface: ISldWorks
member: GetButtonPosition
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2010 SP0
categories: [core, documents, ui]
---

# ISldWorks.GetButtonPosition

Gets the center coordinates of the specified SOLIDWORKS toolbar button.

## Signature

```csharp
System.Boolean GetButtonPosition(System.Int32 PointAt, out System.Int32 LocX, out System.Int32 LocY)
```

## Parameters

- `PointAt` (System.Int32): Command ID for SOLIDWORKS toolbar button as defined in swCommands_e
- `LocX` (System.Int32): x coordinate of the center of the specified SOLIDWORKS toolbar button
- `LocY` (System.Int32): y coordinate of the center of the specified SOLIDWORKS toolbar button

## Return Value

True if method call is successful, false if not

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ISldWorks.AddToolbar5`
