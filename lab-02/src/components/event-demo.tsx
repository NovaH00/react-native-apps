import { useRef, useState, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

import { Color, Layout, Space, Type } from '@/constants/theme';

type EventType = 'View' | 'Text' | 'TextInput' | 'TextView' | 'EditText' | 'Button';

type EventEntry = {
  id: number;
  type: EventType;
  handler: string;
  at: string;
};

const MAX_EVENTS = 5;

export function EventDemo() {
  const nextEventId = useRef(0);
  const [events, setEvents] = useState<EventEntry[]>([]);

  function logEvent(type: EventType, handler: string) {
    const at = new Date().toLocaleTimeString('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    setEvents((current) =>
      [{ id: nextEventId.current++, type, handler, at }, ...current].slice(0, MAX_EVENTS),
    );
  }

  return (
    <View>
      <Text style={styles.note}>
        Chạm hoặc nhập vào từng thành phần. TextView và EditText dùng Text và TextInput. Button
        dùng Pressable để giữ kiểu hiển thị.
      </Text>

      <View style={styles.panel}>
        <EventRow type="View" handler="onPress">
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Chạm View"
            onPress={() => logEvent('View', 'onPress')}
            style={({ pressed }) => [styles.viewControl, pressed && styles.controlPressed]}>
            <View style={styles.viewControlInner}>
              <Text style={styles.controlText}>Chạm View</Text>
            </View>
          </Pressable>
        </EventRow>

        <EventRow type="Text" handler="onPress">
          <Text
            accessibilityRole="button"
            onPress={() => logEvent('Text', 'onPress')}
            style={styles.linkControl}>
            Chạm Text
          </Text>
        </EventRow>

        <EventRow type="TextInput" handler="onPressIn">
          <EventInput
            placeholder="Nhập TextInput"
            onEvent={() => logEvent('TextInput', 'onPressIn')}
          />
        </EventRow>

        <EventRow type="TextView" handler="onPress">
          <Text
            accessibilityRole="button"
            onPress={() => logEvent('TextView', 'onPress')}
            style={styles.linkControl}>
            Chạm TextView
          </Text>
        </EventRow>

        <EventRow type="EditText" handler="onPressIn">
          <EventInput
            placeholder="Nhập EditText"
            onEvent={() => logEvent('EditText', 'onPressIn')}
          />
        </EventRow>

        <EventRow type="Button" handler="onPress" last>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel="Chạm Button"
            onPress={() => logEvent('Button', 'onPress')}
            style={({ pressed }) => [
              styles.buttonControl,
              pressed && styles.buttonControlPressed,
            ]}>
            <Text style={styles.buttonText}>Chạm Button</Text>
          </Pressable>
        </EventRow>
      </View>

      <View style={styles.logSection}>
        <Text style={styles.logTitle}>Nhật ký sự kiện</Text>
        <View style={styles.logPanel}>
          {events.length === 0 ? (
            <Text style={styles.emptyLog}>Chưa có sự kiện. Chạm một thành phần để bắt đầu.</Text>
          ) : (
            events.map((event, index) => (
              <View
                key={event.id}
                style={[styles.logRow, index === events.length - 1 && styles.lastRow]}>
                <Text style={styles.logType}>{event.type}</Text>
                <Text style={styles.logHandler}>{event.handler}</Text>
                <Text style={styles.logTime}>{event.at}</Text>
              </View>
            ))
          )}
        </View>
      </View>
    </View>
  );
}

function EventRow({
  type,
  handler,
  last = false,
  children,
}: {
  type: EventType;
  handler: string;
  last?: boolean;
  children: ReactNode;
}) {
  return (
    <View style={[styles.eventRow, last && styles.lastRow]}>
      <View style={styles.eventLabel}>
        <Text style={styles.eventType}>{type}</Text>
        <Text style={styles.eventHandler}>{handler}</Text>
      </View>
      <View style={styles.eventControl}>{children}</View>
    </View>
  );
}

function EventInput({ placeholder, onEvent }: { placeholder: string; onEvent: () => void }) {
  const [focused, setFocused] = useState(false);

  return (
    <TextInput
      accessibilityLabel={placeholder}
      placeholder={placeholder}
      placeholderTextColor={Color.textMuted}
      selectionColor={Color.accent}
      onPressIn={onEvent}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={[styles.input, focused && styles.inputFocused]}
    />
  );
}

const styles = StyleSheet.create({
  note: {
    maxWidth: Layout.proseWidth,
    marginBottom: Space.x5,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.body,
    color: Color.textSecondary,
  },
  panel: {
    backgroundColor: Color.surface,
    borderWidth: Layout.borderWidth,
    borderColor: Color.borderSubtle,
    borderRadius: Layout.radius,
  },
  eventRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.x3,
    paddingVertical: Space.x4,
    paddingHorizontal: Space.x5,
    borderBottomWidth: Layout.borderWidth,
    borderBottomColor: Color.borderSubtle,
  },
  lastRow: {
    borderBottomWidth: 0,
  },
  eventLabel: {
    width: Space.x16 + Space.x4,
  },
  eventType: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.caption,
    color: Color.text,
  },
  eventHandler: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textMuted,
  },
  eventControl: {
    flex: 1,
  },
  viewControl: {
    borderWidth: Layout.borderWidth,
    borderColor: Color.border,
    backgroundColor: Color.elevated,
    borderRadius: Layout.radius,
  },
  controlPressed: {
    borderColor: Color.accentBorder,
    backgroundColor: Color.accentSubtle,
  },
  viewControlInner: {
    paddingVertical: Space.x3,
    paddingHorizontal: Space.x4,
  },
  controlText: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.text,
  },
  linkControl: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.caption,
    color: Color.accent,
    paddingVertical: Space.x3,
  },
  input: {
    width: '100%',
    paddingVertical: Space.x3,
    paddingHorizontal: Space.x4,
    borderWidth: Layout.borderWidth,
    borderColor: Color.border,
    borderRadius: Layout.radius,
    backgroundColor: Color.elevated,
    color: Color.text,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    lineHeight: Type.lineHeight.caption,
  },
  inputFocused: {
    borderColor: Color.accent,
  },
  buttonControl: {
    alignItems: 'center',
    paddingVertical: Space.x3,
    paddingHorizontal: Space.x4,
    backgroundColor: Color.accent,
    borderRadius: Layout.radius,
  },
  buttonControlPressed: {
    backgroundColor: Color.accentActive,
  },
  buttonText: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.caption,
    color: Color.onAccent,
  },
  logSection: {
    marginTop: Space.x6,
    gap: Space.x3,
  },
  logTitle: {
    fontFamily: Type.family,
    fontSize: Type.size.body,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.body,
    color: Color.text,
  },
  logPanel: {
    backgroundColor: Color.subtle,
    borderWidth: Layout.borderWidth,
    borderColor: Color.borderSubtle,
    borderRadius: Layout.radius,
  },
  emptyLog: {
    padding: Space.x4,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.body,
    color: Color.textSecondary,
  },
  logRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: Space.x3,
    paddingVertical: Space.x3,
    paddingHorizontal: Space.x4,
    borderBottomWidth: Layout.borderWidth,
    borderBottomColor: Color.borderSubtle,
  },
  logType: {
    flex: 1,
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.bold,
    lineHeight: Type.lineHeight.caption,
    color: Color.text,
  },
  logHandler: {
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textSecondary,
  },
  logTime: {
    minWidth: Space.x12,
    textAlign: 'right',
    fontFamily: Type.family,
    fontSize: Type.size.caption,
    fontWeight: Type.weight.regular,
    lineHeight: Type.lineHeight.caption,
    color: Color.textMuted,
    fontVariant: ['tabular-nums'],
  },
});
