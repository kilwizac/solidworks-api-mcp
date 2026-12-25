---
type: method
interface: IDatumTag
member: SetLabel
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [dimensions]
---

# IDatumTag.SetLabel

Sets the label for this datum tag.

## Signature

```csharp
System.Boolean SetLabel(System.String Label)
```

## Parameters

- `Label` (System.String): Text string

## Return Value

True if the label was successfully set, false if not

## Remarks

The label can consist of up to two characters. If the specified label is more than two characters long, SOLIDWORKS does not change the symbol and returns false.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0

## See Also

- `IDatumTag.GetLabel`
