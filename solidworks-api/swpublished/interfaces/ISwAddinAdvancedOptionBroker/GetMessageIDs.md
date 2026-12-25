---
type: method
interface: ISwAddinAdvancedOptionBroker
member: GetMessageIDs
returns: void
docset: swpublished
deprecated: false
since_version: 2010 SP0
categories: [documents]
---

# ISwAddinAdvancedOptionBroker.GetMessageIDs

Gets all of the dismissed messages currently listed on Tools > Options > System Options > Messages/Errors/Warnings.

## Signature

```csharp
void GetMessageIDs(out System.Object IDs, out System.Object Message)
```

## Parameters

- `IDs` (System.Object): Array of dismissed message IDs
- `Message` (System.Object): Array of dismissed message strings

## Availability

SOLIDWORKS 2010 FCS, Revision Number 18.0

## See Also

- `ISwAddinAdvancedOptionBroker.SetMessageIDs`
