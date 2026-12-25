---
type: method
interface: IGtol
member: GetFromTo
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2023 SP0
categories: [dimensions]
---

# IGtol.GetFromTo

Gets whether the From-To symbol is present in this Gtol.

## Signature

```csharp
System.Boolean GetFromTo()
```

## Return Value

True if From-To symbol is present, false if not

## Remarks

The From-To symbol:
- is present below the Gtol frame.
- specifies that the Gtol value applies from one point or entity to another.

If this method returns true, then call IGtol::GetFromToText and IGtol::SetFromToText to retrieve and set the From-To labels for this Gtol.

## Availability

SOLIDWORKS 2023 SP0 and later

## Examples

- [IGtolFrame](https://help.solidworks.com/2026/english/api/sldworksapi/SolidWorks.Interop.sldworks~SolidWorks.Interop.sldworks.IGtolFrame.html)
