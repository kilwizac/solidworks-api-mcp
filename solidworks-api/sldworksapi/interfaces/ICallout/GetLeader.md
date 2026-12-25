---
type: method
interface: ICallout
member: GetLeader
returns: System.Boolean
docset: sldworksapi
deprecated: false
since_version: 2009 SP0
categories: [ui]
---

# ICallout.GetLeader

Gets the leader properties of the callout.

## Signature

```csharp
System.Boolean GetLeader(ref System.Boolean Visible, ref System.Boolean Multiple)
```

The help page gives `Multiple` and `Visible` as `out`; the SOLIDWORKS type library defines `ref`.

## Parameters

- `Visible` (System.Boolean): True if leader is displayed, false if not (see Remarks)
- `Multiple` (System.Boolean): True if multiple leaders are displayed, false if not

## Remarks

If Visible is false, then ICallout::TargetStyle is swCalloutTargetStyle_None.

## Availability

SOLIDWORKS 2009 FCS, Revision Number 17.0

## See Also

- `ICallout.SetLeader`
