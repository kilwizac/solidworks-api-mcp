---
type: method
interface: ISldWorks
member: DefineMessageBar
returns: System.Object
docset: sldworksapi
deprecated: false
since_version: 2022 SP0
categories: [core, documents, ui]
---

# ISldWorks.DefineMessageBar

Called by a SOLIDWORKS add-in, creates a message bar definition object.

## Signature

```csharp
System.Object DefineMessageBar(System.String UniqueName)
```

## Parameters

- `UniqueName` (System.String): Unique ID of this message bar

## Return Value

IMessageBarDefinition

## Remarks

It is the add-in's responsibility to ensure that the ID is unique by using, for example, a combination of add-in module name and unique message identifier:

"MyAddInName+ID_MYMESSAGE1"

## Availability

SOLIDWORKS 2022 FCS, Revision Number 30

## Examples

See the IMessageBarHandler examples.
