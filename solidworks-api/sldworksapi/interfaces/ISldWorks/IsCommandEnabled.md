---
type: method
interface: ISldWorks
member: IsCommandEnabled
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [core, documents, ui]
---

# ISldWorks.IsCommandEnabled

Gets whether the specified command is enabled.

## Signature

```csharp
System.Boolean IsCommandEnabled(System.Int32 CommandID)
```

## Parameters

- `CommandID` (System.Int32): Command ID as defined swCommands_e (see Remarks)

## Return Value

True if the command is enabled, false if not

## Remarks

Before using this method, you must add a reference to the version-specific SOLIDWORKS Commands type library to access the SOLIDWORKS commands.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ISldWorks.RunCommand`
