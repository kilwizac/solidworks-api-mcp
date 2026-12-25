---
type: method
interface: IPartDoc
member: InsertBends2
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2000 SP0
categories: [core, parts, ui]
---

# IPartDoc.InsertBends2

Creates bends in a thin-feature part.

## Signature

```csharp
System.Boolean InsertBends2(System.Double Radius, System.String UseBendTable, System.Double UseKfactor, System.Double UseBendAllowance, System.Boolean UseAutoRelief, System.Double OffsetRatio, System.Boolean DoFlatten)
```

## Parameters

- `Radius` (System.Double): Radius of the bends
- `UseBendTable` (System.String): Bend table name (.btl file)
- `UseKfactor` (System.Double): K-Factor ratio or -1 if not used
- `UseBendAllowance` (System.Double): Bend allowance value or -1 if not used
- `UseAutoRelief` (System.Boolean): True if auto-relief cuts are to be added, false if not
- `OffsetRatio` (System.Double): Distance relief cut extends beyond bend (see Remarks)
- `DoFlatten` (System.Boolean): True to create these three features: Sheet-Metal, Flatten-Bends, and Process-Bends, false to create only the Sheet-Metal feature

## Return Value

True if successful, false if not

## Remarks

The offsetRatio argument is from 0.05 to 2.0. Any other value fails to create the
bend features.

When True is passed to doFlatten, all three Sheet-Metal features are created.

For more information on these arguments, see SOLIDWORKS Help.

## Availability

SOLIDWORKS 2000 FCS, Revision Number 8.0
