---
type: method
interface: IGtol
member: SetFromToText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.SetFromToText

Adds a From-To symbol and sets the From-To text for this Gtol.

## Signature

```csharp
System.Boolean SetFromToText(System.Boolean EnableFromTo, System.String FromText, System.String ToText)
```

## Parameters

- `EnableFromTo` (System.Boolean): True to enable From-To symbol
- `FromText` (System.String): From text label
- `ToText` (System.String): To text label

## Return Value

True if From-To text successfully set, false if not

## Remarks

The From-To symbol:
- is present below the Gtol frame.
- specifies that the Gtol value applies from one point or entity to another.

## Availability

SOLIDWORKS 2023 FCS, Revision Number 31

## Examples

See the IGtolFrame examples.

## See Also

- `IGtol.GetFromToText`
