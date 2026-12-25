---
type: method
interface: IGtol
member: GetFromToText
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.GetFromToText

Gets the From-To text of this Gtol.

## Signature

```csharp
System.Boolean GetFromToText(out System.String FromText, out System.String ToText)
```

## Parameters

- `FromText` (System.String): From text label
- `ToText` (System.String): To text label

## Return Value

True if From-To text successfully retrieved, false if not

## Remarks

The From-To symbol:
- is present below the Gtol frame.
- specifies that the Gtol value applies from one point or entity to another.

Before calling this method, use IGtol::GetFromTo to determine whether the From-To symbol is present.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)

## See Also

- `IGtol.SetFromToText`
